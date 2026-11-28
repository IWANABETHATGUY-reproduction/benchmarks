import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1087 } from '../c10/c1087';
import { Component1088 } from '../c10/c1088';
import { Component1089 } from '../c10/c1089';

interface Item362<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode362 { Compact, Expanded, Hidden }

export interface Component362Props extends BaseProps {
  label?: string;
  initialMode?: Mode362;
  children?: ReactNode;
}

function computeItems362(seed: number, size: number): Item362[] {
  const items: Item362[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 374) % 997 });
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

export function Component362({ id, depth, className, onSelect, label = 'Component 362', initialMode = Mode362.Compact }: Component362Props) {
  const [mode, setMode] = useState<Mode362>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems362(374, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode362.Compact ? Mode362.Expanded : Mode362.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode362.Hidden) return null;

  return (
    <section className={classNames('component-362', className, mode === Mode362.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode362.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1087 id={id + '-1087'} depth={depth + 1} onSelect={onSelect} />
        <Component1088 id={id + '-1088'} depth={depth + 1} onSelect={onSelect} />
        <Component1089 id={id + '-1089'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
