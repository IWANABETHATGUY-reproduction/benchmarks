import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1720 } from '../c17/c1720';
import { Component1721 } from '../c17/c1721';
import { Component1722 } from '../c17/c1722';

interface Item573<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode573 { Compact, Expanded, Hidden }

export interface Component573Props extends BaseProps {
  label?: string;
  initialMode?: Mode573;
  children?: ReactNode;
}

function computeItems573(seed: number, size: number): Item573[] {
  const items: Item573[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 62) % 997 });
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

export function Component573({ id, depth, className, onSelect, label = 'Component 573', initialMode = Mode573.Compact }: Component573Props) {
  const [mode, setMode] = useState<Mode573>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems573(62, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode573.Compact ? Mode573.Expanded : Mode573.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode573.Hidden) return null;

  return (
    <section className={classNames('component-573', className, mode === Mode573.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode573.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1720 id={id + '-1720'} depth={depth + 1} onSelect={onSelect} />
        <Component1721 id={id + '-1721'} depth={depth + 1} onSelect={onSelect} />
        <Component1722 id={id + '-1722'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
