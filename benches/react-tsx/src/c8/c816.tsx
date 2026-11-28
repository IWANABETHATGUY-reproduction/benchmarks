import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2449 } from '../c24/c2449';
import { Component2450 } from '../c24/c2450';
import { Component2451 } from '../c24/c2451';

interface Item816<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode816 { Compact, Expanded, Hidden }

export interface Component816Props extends BaseProps {
  label?: string;
  initialMode?: Mode816;
  children?: ReactNode;
}

function computeItems816(seed: number, size: number): Item816[] {
  const items: Item816[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 646) % 997 });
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

export function Component816({ id, depth, className, onSelect, label = 'Component 816', initialMode = Mode816.Compact }: Component816Props) {
  const [mode, setMode] = useState<Mode816>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems816(646, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode816.Compact ? Mode816.Expanded : Mode816.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode816.Hidden) return null;

  return (
    <section className={classNames('component-816', className, mode === Mode816.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode816.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2449 id={id + '-2449'} depth={depth + 1} onSelect={onSelect} />
        <Component2450 id={id + '-2450'} depth={depth + 1} onSelect={onSelect} />
        <Component2451 id={id + '-2451'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
