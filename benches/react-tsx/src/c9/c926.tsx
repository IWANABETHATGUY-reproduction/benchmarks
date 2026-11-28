import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2779 } from '../c27/c2779';
import { Component2780 } from '../c27/c2780';
import { Component2781 } from '../c27/c2781';

interface Item926<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode926 { Compact, Expanded, Hidden }

export interface Component926Props extends BaseProps {
  label?: string;
  initialMode?: Mode926;
  children?: ReactNode;
}

function computeItems926(seed: number, size: number): Item926[] {
  const items: Item926[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 21) % 997 });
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

export function Component926({ id, depth, className, onSelect, label = 'Component 926', initialMode = Mode926.Compact }: Component926Props) {
  const [mode, setMode] = useState<Mode926>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems926(21, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode926.Compact ? Mode926.Expanded : Mode926.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode926.Hidden) return null;

  return (
    <section className={classNames('component-926', className, mode === Mode926.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode926.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2779 id={id + '-2779'} depth={depth + 1} onSelect={onSelect} />
        <Component2780 id={id + '-2780'} depth={depth + 1} onSelect={onSelect} />
        <Component2781 id={id + '-2781'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
