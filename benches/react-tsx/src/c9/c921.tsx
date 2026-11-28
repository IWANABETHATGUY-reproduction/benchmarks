import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2764 } from '../c27/c2764';
import { Component2765 } from '../c27/c2765';
import { Component2766 } from '../c27/c2766';

interface Item921<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode921 { Compact, Expanded, Hidden }

export interface Component921Props extends BaseProps {
  label?: string;
  initialMode?: Mode921;
  children?: ReactNode;
}

function computeItems921(seed: number, size: number): Item921[] {
  const items: Item921[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 15) % 997 });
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

export function Component921({ id, depth, className, onSelect, label = 'Component 921', initialMode = Mode921.Compact }: Component921Props) {
  const [mode, setMode] = useState<Mode921>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems921(15, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode921.Compact ? Mode921.Expanded : Mode921.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode921.Hidden) return null;

  return (
    <section className={classNames('component-921', className, mode === Mode921.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode921.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2764 id={id + '-2764'} depth={depth + 1} onSelect={onSelect} />
        <Component2765 id={id + '-2765'} depth={depth + 1} onSelect={onSelect} />
        <Component2766 id={id + '-2766'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
