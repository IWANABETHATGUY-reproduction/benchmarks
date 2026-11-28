import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component517 } from '../c5/c517';
import { Component518 } from '../c5/c518';
import { Component519 } from '../c5/c519';

interface Item172<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode172 { Compact, Expanded, Hidden }

export interface Component172Props extends BaseProps {
  label?: string;
  initialMode?: Mode172;
  children?: ReactNode;
}

function computeItems172(seed: number, size: number): Item172[] {
  const items: Item172[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 13) % 997 });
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

export function Component172({ id, depth, className, onSelect, label = 'Component 172', initialMode = Mode172.Compact }: Component172Props) {
  const [mode, setMode] = useState<Mode172>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems172(13, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode172.Compact ? Mode172.Expanded : Mode172.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode172.Hidden) return null;

  return (
    <section className={classNames('component-172', className, mode === Mode172.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode172.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component517 id={id + '-517'} depth={depth + 1} onSelect={onSelect} />
        <Component518 id={id + '-518'} depth={depth + 1} onSelect={onSelect} />
        <Component519 id={id + '-519'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
