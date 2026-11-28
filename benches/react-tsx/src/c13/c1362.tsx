import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4087 } from '../c40/c4087';
import { Component4088 } from '../c40/c4088';
import { Component4089 } from '../c40/c4089';

interface Item1362<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1362 { Compact, Expanded, Hidden }

export interface Component1362Props extends BaseProps {
  label?: string;
  initialMode?: Mode1362;
  children?: ReactNode;
}

function computeItems1362(seed: number, size: number): Item1362[] {
  const items: Item1362[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 128) % 997 });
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

export function Component1362({ id, depth, className, onSelect, label = 'Component 1362', initialMode = Mode1362.Compact }: Component1362Props) {
  const [mode, setMode] = useState<Mode1362>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1362(128, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1362.Compact ? Mode1362.Expanded : Mode1362.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1362.Hidden) return null;

  return (
    <section className={classNames('component-1362', className, mode === Mode1362.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1362.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4087 id={id + '-4087'} depth={depth + 1} onSelect={onSelect} />
        <Component4088 id={id + '-4088'} depth={depth + 1} onSelect={onSelect} />
        <Component4089 id={id + '-4089'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
