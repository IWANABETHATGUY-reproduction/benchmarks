import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component646 } from '../c6/c646';
import { Component647 } from '../c6/c647';
import { Component648 } from '../c6/c648';

interface Item215<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode215 { Compact, Expanded, Hidden }

export interface Component215Props extends BaseProps {
  label?: string;
  initialMode?: Mode215;
  children?: ReactNode;
}

function computeItems215(seed: number, size: number): Item215[] {
  const items: Item215[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 237) % 997 });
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

export function Component215({ id, depth, className, onSelect, label = 'Component 215', initialMode = Mode215.Compact }: Component215Props) {
  const [mode, setMode] = useState<Mode215>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems215(237, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode215.Compact ? Mode215.Expanded : Mode215.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode215.Hidden) return null;

  return (
    <section className={classNames('component-215', className, mode === Mode215.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode215.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component646 id={id + '-646'} depth={depth + 1} onSelect={onSelect} />
        <Component647 id={id + '-647'} depth={depth + 1} onSelect={onSelect} />
        <Component648 id={id + '-648'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
