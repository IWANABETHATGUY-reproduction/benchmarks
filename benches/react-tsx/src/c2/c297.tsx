import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component892 } from '../c8/c892';
import { Component893 } from '../c8/c893';
import { Component894 } from '../c8/c894';

interface Item297<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode297 { Compact, Expanded, Hidden }

export interface Component297Props extends BaseProps {
  label?: string;
  initialMode?: Mode297;
  children?: ReactNode;
}

function computeItems297(seed: number, size: number): Item297[] {
  const items: Item297[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 784) % 997 });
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

export function Component297({ id, depth, className, onSelect, label = 'Component 297', initialMode = Mode297.Compact }: Component297Props) {
  const [mode, setMode] = useState<Mode297>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems297(784, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode297.Compact ? Mode297.Expanded : Mode297.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode297.Hidden) return null;

  return (
    <section className={classNames('component-297', className, mode === Mode297.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode297.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component892 id={id + '-892'} depth={depth + 1} onSelect={onSelect} />
        <Component893 id={id + '-893'} depth={depth + 1} onSelect={onSelect} />
        <Component894 id={id + '-894'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
