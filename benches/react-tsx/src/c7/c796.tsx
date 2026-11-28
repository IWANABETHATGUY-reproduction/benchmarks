import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2389 } from '../c23/c2389';
import { Component2390 } from '../c23/c2390';
import { Component2391 } from '../c23/c2391';

interface Item796<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode796 { Compact, Expanded, Hidden }

export interface Component796Props extends BaseProps {
  label?: string;
  initialMode?: Mode796;
  children?: ReactNode;
}

function computeItems796(seed: number, size: number): Item796[] {
  const items: Item796[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 342) % 997 });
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

export function Component796({ id, depth, className, onSelect, label = 'Component 796', initialMode = Mode796.Compact }: Component796Props) {
  const [mode, setMode] = useState<Mode796>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems796(342, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode796.Compact ? Mode796.Expanded : Mode796.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode796.Hidden) return null;

  return (
    <section className={classNames('component-796', className, mode === Mode796.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode796.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2389 id={id + '-2389'} depth={depth + 1} onSelect={onSelect} />
        <Component2390 id={id + '-2390'} depth={depth + 1} onSelect={onSelect} />
        <Component2391 id={id + '-2391'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
