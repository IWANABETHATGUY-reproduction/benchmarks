import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component433 } from '../c4/c433';
import { Component434 } from '../c4/c434';
import { Component435 } from '../c4/c435';

interface Item144<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode144 { Compact, Expanded, Hidden }

export interface Component144Props extends BaseProps {
  label?: string;
  initialMode?: Mode144;
  children?: ReactNode;
}

function computeItems144(seed: number, size: number): Item144[] {
  const items: Item144[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 36) % 997 });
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

export function Component144({ id, depth, className, onSelect, label = 'Component 144', initialMode = Mode144.Compact }: Component144Props) {
  const [mode, setMode] = useState<Mode144>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems144(36, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode144.Compact ? Mode144.Expanded : Mode144.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode144.Hidden) return null;

  return (
    <section className={classNames('component-144', className, mode === Mode144.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode144.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component433 id={id + '-433'} depth={depth + 1} onSelect={onSelect} />
        <Component434 id={id + '-434'} depth={depth + 1} onSelect={onSelect} />
        <Component435 id={id + '-435'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
