import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2239 } from '../c22/c2239';
import { Component2240 } from '../c22/c2240';
import { Component2241 } from '../c22/c2241';

interface Item746<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode746 { Compact, Expanded, Hidden }

export interface Component746Props extends BaseProps {
  label?: string;
  initialMode?: Mode746;
  children?: ReactNode;
}

function computeItems746(seed: number, size: number): Item746[] {
  const items: Item746[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 410) % 997 });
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

export function Component746({ id, depth, className, onSelect, label = 'Component 746', initialMode = Mode746.Compact }: Component746Props) {
  const [mode, setMode] = useState<Mode746>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems746(410, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode746.Compact ? Mode746.Expanded : Mode746.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode746.Hidden) return null;

  return (
    <section className={classNames('component-746', className, mode === Mode746.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode746.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2239 id={id + '-2239'} depth={depth + 1} onSelect={onSelect} />
        <Component2240 id={id + '-2240'} depth={depth + 1} onSelect={onSelect} />
        <Component2241 id={id + '-2241'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
