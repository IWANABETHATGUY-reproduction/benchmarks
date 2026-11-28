import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4942 } from '../c49/c4942';
import { Component4943 } from '../c49/c4943';
import { Component4944 } from '../c49/c4944';

interface Item1647<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1647 { Compact, Expanded, Hidden }

export interface Component1647Props extends BaseProps {
  label?: string;
  initialMode?: Mode1647;
  children?: ReactNode;
}

function computeItems1647(seed: number, size: number): Item1647[] {
  const items: Item1647[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 599) % 997 });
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

export function Component1647({ id, depth, className, onSelect, label = 'Component 1647', initialMode = Mode1647.Compact }: Component1647Props) {
  const [mode, setMode] = useState<Mode1647>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1647(599, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1647.Compact ? Mode1647.Expanded : Mode1647.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1647.Hidden) return null;

  return (
    <section className={classNames('component-1647', className, mode === Mode1647.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1647.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4942 id={id + '-4942'} depth={depth + 1} onSelect={onSelect} />
        <Component4943 id={id + '-4943'} depth={depth + 1} onSelect={onSelect} />
        <Component4944 id={id + '-4944'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
