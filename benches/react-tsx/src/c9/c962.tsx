import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2887 } from '../c28/c2887';
import { Component2888 } from '../c28/c2888';
import { Component2889 } from '../c28/c2889';

interface Item962<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode962 { Compact, Expanded, Hidden }

export interface Component962Props extends BaseProps {
  label?: string;
  initialMode?: Mode962;
  children?: ReactNode;
}

function computeItems962(seed: number, size: number): Item962[] {
  const items: Item962[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 730) % 997 });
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

export function Component962({ id, depth, className, onSelect, label = 'Component 962', initialMode = Mode962.Compact }: Component962Props) {
  const [mode, setMode] = useState<Mode962>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems962(730, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode962.Compact ? Mode962.Expanded : Mode962.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode962.Hidden) return null;

  return (
    <section className={classNames('component-962', className, mode === Mode962.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode962.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2887 id={id + '-2887'} depth={depth + 1} onSelect={onSelect} />
        <Component2888 id={id + '-2888'} depth={depth + 1} onSelect={onSelect} />
        <Component2889 id={id + '-2889'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
