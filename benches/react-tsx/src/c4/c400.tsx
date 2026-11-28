import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1201 } from '../c12/c1201';
import { Component1202 } from '../c12/c1202';
import { Component1203 } from '../c12/c1203';

interface Item400<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode400 { Compact, Expanded, Hidden }

export interface Component400Props extends BaseProps {
  label?: string;
  initialMode?: Mode400;
  children?: ReactNode;
}

function computeItems400(seed: number, size: number): Item400[] {
  const items: Item400[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 605) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component400({ id, depth, className, onSelect, label = 'Component 400', initialMode = Mode400.Compact }: Component400Props) {
  const [mode, setMode] = useState<Mode400>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems400(605, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode400.Compact ? Mode400.Expanded : Mode400.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode400.Hidden) return null;

  return (
    <section className={classNames('component-400', className, mode === Mode400.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode400.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1201 id={id + '-1201'} depth={depth + 1} onSelect={onSelect} />
        <Component1202 id={id + '-1202'} depth={depth + 1} onSelect={onSelect} />
        <Component1203 id={id + '-1203'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
